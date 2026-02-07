import React, { useState } from 'react';
import { Card, CardContent } from './ui/card';

const MatrixBox = ({ title, description, probability, backgroundColor, isVisible }) => {
  return (
    <div className={`${backgroundColor} p-6 rounded-lg transition-opacity duration-500 ${
      isVisible ? 'opacity-100' : 'opacity-0'
    }`}>
      <h3 className="text-lg font-semibold text-gray-800 mb-3" dangerouslySetInnerHTML={{ __html: title }}></h3>
      <p className="text-gray-700 mb-3">{description}</p>
      <p className="text-gray-600" dangerouslySetInnerHTML={{ __html: probability }}></p>
    </div>
  );
};

const NullHypothesisMatrix = () => {
  const [visibleBox, setVisibleBox] = useState(0);
  const [showDecisionMatrix, setShowDecisionMatrix] = useState(false);
  const [showKeyPoints, setShowKeyPoints] = useState(false);

  const matrixBoxes = [
    {
      title: 'Correct: Keep H<sub>0</sub>',
      description: 'TRUE NEGATIVE: We correctly maintain that groups are equal',
      probability: 'Probability = 1 - α',
      backgroundColor: 'bg-green-100',
      position: { row: 1, col: 1 }
    },
    {
      title: 'Error: Reject H<sub>0</sub>',
      description: 'FALSE POSITIVE: We claim a difference that isn\'t there',
      probability: 'Probability = α (Type I Error)',
      backgroundColor: 'bg-red-100',
      position: { row: 2, col: 1 }
    },
    {
      title: 'Error: Keep H<sub>0</sub>',
      description: 'FALSE NEGATIVE: We miss a real difference between groups',
      probability: 'Probability = β (Type II Error)',
      backgroundColor: 'bg-red-100',
      position: { row: 1, col: 2 }
    },
    {
      title: 'Correct: Reject H<sub>0</sub>',
      description: '  TRUE POSITIVE: We correctly detect a real difference',
      probability: 'Probability = 1 - β (Power)',
      backgroundColor: 'bg-green-100',
      position: { row: 2, col: 2 }
    }
  ];

  const handleNext = () => {
    if (visibleBox < 4) {
      setVisibleBox(prev => prev + 1);
    }
    if (visibleBox === 3) {
      setTimeout(() => setShowKeyPoints(true), 500);
    }
  };

  const handlePrevious = () => {
    setVisibleBox(prev => (prev > 0 ? prev - 1 : prev));
    if (visibleBox === 1) {
      setShowKeyPoints(false);
    }
  };

  const handleStartMatrix = () => {
    setShowDecisionMatrix(true);
  };

  return (
    <div className="space-y-8 p-4">
      {/* First Card: Null Hypothesis Explanation */}
      <Card>
        <CardContent>
          <h2 className="text-xl font-bold mb-4">Starting Point: Null Hypothesis (H<sub>0</sub>)</h2>
          <div className="bg-blue-50 p-4 rounded mb-6">
            <p className="text-lg mb-2">H<sub>0</sub>: Treatment Group ≈ Control Group</p>
            <p className="text-sm"><i>(We assume no difference between groups until proven otherwise)</i></p>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-gray-50 p-4 rounded">
              <h3 className="font-bold mb-2">Control Group</h3>
              <div className="text-sm">Mean = 99.8</div>
              <div className="text-sm">SD = 15.1</div>
            </div>
            <div className="bg-gray-50 p-4 rounded">
              <h3 className="font-bold mb-2">Treatment Group</h3>
              <div className="text-sm">Mean = 100.1</div>
              <div className="text-sm">SD = 15.2</div>
            </div>
          </div>

          {!showDecisionMatrix && (
            <div className="flex justify-center">
              <button 
                onClick={handleStartMatrix}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                Continue
              </button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Second Card: Decision Matrix */}
      {showDecisionMatrix && (
        <div className="transition-opacity duration-500 opacity-100">
          <Card>
            <CardContent>
              <h2 className="text-xl font-bold mb-4">Our Decision Process</h2>
              
              <div className="flex">
                {/* Vertical Axis Label */}
                <div className="mr-8 pt-20 relative">
                  <div className="mt-20 space-y-20">
                    <div className="text-right pr-4 text-lg font-semibold text-gray-800">Decision: Keep H<sub>0</sub></div>
                    <div className="text-right pr-4 text-lg font-semibold text-gray-800">Decision: Reject H<sub>0</sub></div>
                  </div>
                </div>

                {/* Matrix Content */}
                <div className="flex-1">
                  {/* Column Headers */}
                  <div className="grid grid-cols-2 gap-8 mb-6">
                    <div className="text-center text-lg font-semibold text-gray-800">Reality: Groups ARE Equal</div>
                    <div className="text-center text-lg font-semibold text-gray-800">Reality: Groups ARE Different</div>
                  </div>

                  {/* Matrix Grid */}
                  <div className="grid grid-cols-2 gap-8">
                    <div className="space-y-8">
                      <MatrixBox {...matrixBoxes[0]} isVisible={visibleBox >= 1} />
                      <MatrixBox {...matrixBoxes[1]} isVisible={visibleBox >= 4} />
                    </div>
                    <div className="space-y-8">
                      <MatrixBox {...matrixBoxes[2]} isVisible={visibleBox >= 3} />
                      <MatrixBox {...matrixBoxes[3]} isVisible={visibleBox >= 2} />
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex justify-center gap-6">
                <button 
                  onClick={handlePrevious}
                  className="px-6 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 disabled:opacity-50 font-medium"
                  disabled={visibleBox === 0}
                >
                  Previous
                </button>
                <button 
                  onClick={handleNext}
                  className="px-6 py-2 bg-blue-400 text-white rounded-md hover:bg-blue-500 disabled:opacity-50 font-medium"
                  disabled={visibleBox >= 4}
                >
                  Next
                </button>
              </div>

              <div className="mt-4 text-center text-sm text-gray-600">
                Box {visibleBox} of 4
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Third Card: Key Points */}
      {showKeyPoints && (
        <div className="transition-opacity duration-500 opacity-100">
          <Card>
            <CardContent>
              <h2 className="text-xl font-bold mb-4">Key Points About H<sub>0</sub></h2>
              <div className="space-y-4">
                <div className="flex items-start gap-2">
                  <div className="bg-blue-100 p-2 rounded-full">1</div>
                  <p>We start by assuming groups are the same (H<sub>0</sub>)</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="bg-blue-100 p-2 rounded-full">2</div>
                  <p>We need strong evidence to reject this assumption</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="bg-blue-100 p-2 rounded-full">3</div>
                  <p>The burden of proof is on showing a difference exists</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="bg-blue-100 p-2 rounded-full">4</div>
                  <p>This approach helps control false positive claims</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default NullHypothesisMatrix;