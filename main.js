//--------------All variables go aqui
var DefaultEP = 100;
var DefaultEQ = 100;
var DefaultSupplyElasticity = 1;
var DefaultDemandElasticity = 1;

var EP;
var EQ;
var SupplyElasticity;
var DemandElasticity

var DemandSlope;
var RealDemandStartY;
var RealDemandEndY;
var RealDemandStartX;
var RealDemandEndX;
//Used for when zooming in and moving the graph
var DemandStartY;
var DemandEndY;
var DemandStartX;
var DemandEndX;

var SupplySlope;
var RealSupplyStartY;
var RealSupplyEndY;
var RealSupplyStartX;
var RealSupplyEndX;
//Used for when zooming in and moving the graph
var SupplyStartY;
var SupplyEndY;
var SupplyStartX;
var SupplyEndX;

//Used for when zooming in and moving the graph
var EPStartY;
var EPEndY;
var EPStartX;
var EPEndX;
var EQStartY;
var EQEndY;
var EQStartX;
var EQEndX;

var EP2;
var EQ2;

var EP2StartY;
var EP2EndY;
var EP2StartX;
var EP2EndX;
var EQ2StartY;
var EQ2EndY;
var EQ2StartX;
var EQ2EndX;

//Variables with real are used to keep track of the real numbers, unmodified from the graph yk
var RealNewSupplyStartY;
var RealNewSupplyEndY;
var RealNewSupplyStartX;
var RealNewSupplyEndX;

var RealNewDemandStartY;
var RealNewDemandEndY;
var RealNewDemandStartX;
var RealNewDemandEndX;
//Used for when zooming in and moving the graph
var NewSupplyStartY;
var NewSupplyEndY;
var NewSupplyStartX;
var NewSupplyEndX;

var NewDemandStartY;
var NewDemandEndY;
var NewDemandStartX;
var NewDemandEndX;

var PriceCeiling;
var RealPriceCeiling;
var PriceFloor;
var RealPriceFloor;

var SquareBottom;
var SquareHeight;
var SquareWidth;

var DWLX1;
var DWLX2;
var DWLX3;
var DWLY1;
var DWLY2;
var DWLY3;

var ModifierMode = 'None';
var TaxMode = 'ProducerLevied'

var Tax;
var Subsidy;
//-----------------------Outputs & more random variables
var ProducerSurplus;
var ConsumerSurplus;
var TotalSurplus;

var ConsumerSurplus2;
var ProducerSurplus2;
var TotalSurplus2;
var DeadWeightLoss;
var TaxRevenue;
var SubsidyCost;
var Shortage;
var Surplus;

//----------------------Different graph stoarge variables (like arrays)
/*   THIS IS THE CORE CONCEPT THIS IS HERE FOR ME TO REMEMBER 
var GraphNumber = 1;
var StoreEP = 2;
var StoreEQ = 3;
var Graph = [GraphNumber, StoreEP, StoreEQ]
var GraphsArray = [Graph]

//adding a new graph to the graphsarray
GraphNumber = 2
Graph = [GraphNumber, StoreEP, StoreEQ]
GraphsArray.push(Graph);

console.log(GraphsArray);
//actually i think you can just skip the storeEP variables idk why i though u need them
// ig they make it less confusing a little but i change my mind
// The reason Graph is an array and not an object is because when you change a property
of an object it will change for all existing versions of the object, unlike an array,
which is what this thing relies on.
Basically even though using an object would make the code so much more cleaner idk how to get
it to work properly it keeps being mean
*/

/* THIS COMMENT IS VERY VERY IMPORTANT!!!!!!-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_
    FIRST SLOT OF THE GRAPH ARRAY IS THE GRAPH NUMBER (0)
    SECOND SLOT OF THE GRAPH ARRAY IS THE GRAPH NAME (1)
    THIRD SLOT OF THE GRAPH ARRAY IS THE EP (2)
    FOURTH SLOT OF THE GRAPH ARRAY IS THE EQ (3)
    FIFTH SLOT OF THE GRAPH ARRAY IS THE SUPPLY ELASTICITY (4)
    SIXTH SLOT OF THE GRAPH ARRAY IS THE DEMAND ELASTICITY (5)
    SEVENTH SLOT OF THE GRAPH ARRAY IS THE MODIFIER MODE (6)
    EIGHTH SLOT OF THE GRAPH ARRAY IS THE MODIFIER VALUE (like what number is input) (7)
    OPTIONAL NINTH SLOT IS FOR WHICH SIDE A TAX IS LEVIED (only used for tax)(8)
    -_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-
*/

var CurrentGraphNumber = 1;
var TotalGraphNumber = 1;

var GraphNumber = 1;
var GraphName = 'Graph 1'
var StoreEP = DefaultEP;
var StoreEQ = DefaultEQ;
var StoreSupplyElasticity = DefaultSupplyElasticity;
var StoreDemandElasticity = DefaultDemandElasticity;
var StoreModifierMode = 'none';
var StoreModifierValue = 'none';
var StoreTaxMode = 'none';

var Graph = [
    GraphNumber,
    GraphName,
    StoreEP, 
    StoreEQ,
    StoreSupplyElasticity,
    StoreDemandElasticity,
    StoreModifierMode,
    StoreModifierValue,
    StoreTaxMode
]
var GraphsArray = [Graph]
console.log(GraphsArray);

var NewGraphButton = document.getElementById('NewGraphButton');
var TemplateButton = document.getElementById('TemplateButton');
var GraphScrollWindow = document.getElementById('GraphScrollWindow');
var DemandCurve = document.getElementById('DemandCurve');
var SupplyCurve = document.getElementById('SupplyCurve');
var EPLine = document.getElementById('EPLine');
var EQLine = document.getElementById('EQLine');
var EPDisplay = document.getElementById('EP display');
var EQDisplay = document.getElementById('EQ display');
var Modifiers = document.getElementById('Modifiers');
var NewSupplyCurve = document.getElementById('NewSupplyCurve');
var NewDemandCurve = document.getElementById('NewDemandCurve');
var EP2Line = document.getElementById('EP2Line');
var EQ2Line = document.getElementById('EQ2Line');
var EP2Display = document.getElementById('EP2 display');
var EQ2Display = document.getElementById('EQ2 display');
var PriceCeilingLine = document.getElementById('PriceCeilingLine');
var PriceFloorLine = document.getElementById('PriceFloorLine');
var GraphNameDisplay = document.getElementById('GraphName');
var GraphNameInput = document.getElementById('NameInput');
var SubmitButton = document.getElementById('SubmitBasicInputs');
var MoveUpButton = document.getElementById('MoveUpButton');
var MoveDownButton = document.getElementById('MoveDownButton');
var ZoomInButton = document.getElementById('ZoomInButton');
var ZoomOutButton = document.getElementById('ZoomOutButton');
var TaxInputs = document.getElementById('TaxInputs');
var SubsidyInputs = document.getElementById('SubsidyInputs');
var PriceCeilingInputs = document.getElementById('PriceCeilingInputs');
var PriceFloorInputs = document.getElementById('PriceFloorInputs');
var EPOutput = document.getElementById('EPOutput');
var EQOutput = document.getElementById('EQOutput');
var ConsumerSurplusOutput = document.getElementById('ConsumerSurplus');
var ProducerSurplusOutput = document.getElementById('ProducerSurplus');
var TotalSurplusOutput = document.getElementById('TotalSurplus')
var EP2Output = document.getElementById('EP2Output');
var EQ2Output = document.getElementById('EQ2Output');
var ConsumerSurplus2Output = document.getElementById('ConsumerSurplus2');
var ProducerSurplus2Output = document.getElementById('ProducerSurplus2');
var TotalSurplus2Output = document.getElementById('TotalSurplus2')
var DeadWeightLossOutput = document.getElementById('DeadWeightLoss');
var TaxRevenueOutput = document.getElementById('TaxRevenueOutput');
var SubsidyCostOutput = document.getElementById('SubsidyCostOutput');
var ShortageOutput = document.getElementById('ShortageOutput');
var SurplusOutput = document.getElementById('SurplusOutput');
var Square = document.getElementById('Square');
var DWLZone = document.getElementById('DeadWeightLossZone');
var TaxModes = document.getElementById('TaxMode');

var zoom = 1;
var move = 0;

var BigNumber = 100000
//-----------------------------CREATE FIRST GRAPH BUTTON
var clone = TemplateButton.cloneNode(true);
GraphScrollWindow.appendChild(clone);
clone.style.display = 'inline-block'
clone.id = 'Graph1Button'

clone.style.backgroundColor = 'orangered'
//add event listener to the graph button
clone.addEventListener('click', changeGraphFunction);

//----------------------------------------------MAIN FUNCTIONS 
function updateGraph() {
    EP = Number(document.getElementById('EP input').value);
    EQ = Number(document.getElementById('EQ input').value);

    EPOutput.innerHTML = 'Equilibrium Price: $' + EP;
    EQOutput.innerHTML = 'Equilibrium Quantity: ' + EQ;

    console.log('Equilibrium Price: ' + EP);
    console.log('Equilibrium Quantity: ' + EQ);

    SupplyElasticity = Number(document.getElementById('Supply Elasticity').value);
    DemandElasticity = Number(document.getElementById('Demand Elasticity').value);

    EPDisplay.innerHTML =
    '$' + document.getElementById('EP input').value;
    EQDisplay.innerHTML =
    document.getElementById('EQ input').value;

    DemandSlope = -(EP / (DemandElasticity * EQ));
    DemandStartX = 0;
    DemandEndX = BigNumber;

    SupplySlope = EP / (SupplyElasticity * EQ);
    SupplyStartX = 0;
    SupplyEndX = BigNumber;
    
    //-------------------------CALCULATE S&D CURVE ENDPOINTS
    // Y = mx - mEQ + EP
    //solving for Y values of each line, since X is already given duh
    DemandStartY = -(DemandSlope * EQ) + EP; //find y intercept
    DemandEndY = (DemandSlope * BigNumber) - (DemandSlope * EQ) + EP;//solve x = big number

    console.log('Demand Slope: ' + DemandSlope);
    console.log('Demand Start Y: ' + DemandStartY);
    console.log('Demand End Y ' + DemandEndY);

    SupplyStartY = -(SupplySlope * EQ) + EP;//find y intercept
    SupplyEndY = (SupplySlope * BigNumber) - (SupplySlope * EQ) + EP;//solve x = big number

    console.log('Supply Slope: ' + SupplySlope);
    console.log('Supply Start Y: ' + SupplyStartY);
    console.log('Supply End Y: ' + SupplyEndY);

    //These variables are used to keep track of the real unmodified points (without any zoom or etc)
    //The variables that don't start with real are used to plot the point, while real is for math that needs the unmodified poitns
    RealDemandStartY = DemandStartY;
    RealDemandEndY = DemandEndY;
    RealDemandStartX = DemandStartX;
    RealDemandEndX = DemandEndX;
    RealSupplyStartY = SupplyStartY;
    RealSupplyEndY = SupplyEndY;
    RealSupplyStartX = SupplyStartX;
    RealSupplyEndX = SupplyEndX;
    //--------------------------CALCULATE EP & EQ LINES (es facil)
    EPStartY = EP;
    EPEndY = EP;
    EPStartX = 0;
    EPEndX = EQ;
    EQStartY = 500;
    EQEndY = EP;
    EQStartX = EQ;
    EQEndX = EQ;
    //---------------------------CALCULATE PRODUCER AND CONSUMER SURPLUS
    ConsumerSurplus = ((RealDemandStartY - EP) * EQ) / 2;
    ProducerSurplus = ((EP - RealSupplyStartY) * EQ) / 2;
    //If RealSupplyStartY is below X axis, the producer surplus needs to be calculated differently cause producer surplus can't go below x axis
    //IM THE GOAT
    if (RealSupplyStartY < 0) {
        var SupplyXIntercept = ((SupplySlope * EQ) - EP) / SupplySlope;
        ProducerSurplus = ProducerSurplus + ((RealSupplyStartY * SupplyXIntercept) / 2);
    }
    TotalSurplus = ConsumerSurplus + ProducerSurplus;
    
    //(round the number to nearest 1000th)
    ConsumerSurplusOutput.innerHTML = 'Consumer Surplus: $' + Math.round(ConsumerSurplus * 1000) / 1000;
    ProducerSurplusOutput.innerHTML = 'Producer Surplus: $' + Math.round(ProducerSurplus * 1000) / 1000;
    TotalSurplusOutput.innerHTML = 'Total Surplus: $' + Math.round(TotalSurplus * 1000) / 1000;
    console.log('Consumer Surplus: ' + ConsumerSurplus);
    console.log('Producer Surplus: ' + ProducerSurplus);
    console.log('Total Surplus: ' + TotalSurplus);

    //--------------------------------SET ALL MODIFIER THINGS TO ZERO
    NewSupplyStartY = 0;
    NewSupplyEndY = 0;
    NewSupplyStartX = 0;
    NewSupplyEndX = 0;
    NewDemandStartY = 0;
    NewDemandEndY = 0;
    NewDemandStartX = 0;
    NewDemandEndX = 0;

    RealNewSupplyStartY = NewSupplyStartY;
    RealNewSupplyEndY = NewSupplyEndY;
    RealNewSupplyStartX = NewSupplyStartX;
    RealNewSupplyEndX = NewSupplyEndX;
    RealNewDemandStartY = NewDemandStartY;
    RealNewDemandEndY = NewDemandEndY;
    RealNewDemandStartX = NewDemandStartX;
    RealNewDemandEndX = NewDemandEndX;

    EP2StartY = 0;
    EP2EndY = 0;
    EP2StartX = 0;
    EP2EndX = 0;
    EQ2StartY = 0;
    EQ2EndY = 0;
    EQ2StartX = 0;
    EQ2EndX = 0;

    SquareBottom = 0;
    SquareHeight = 0;
    SquareWidth = 0;

    DWLX1 = 0;
    DWLX2 = 0;
    DWLX3 = 0;
    DWLY1 = 0;
    DWLY2 = 0;
    DWLY3 = 0;

    PriceCeiling = 0;
    PriceCeilingLine.setAttribute('stroke-width', 0);
    Shortage = 0;

    PriceFloor = 0;
    PriceFloorLine.setAttribute('stroke-width', 0);
    Surplus = 0;

    EP2Display.style.display = 'none'
    EQ2Display.style.display = 'none'
    EP2Output.innerHTML = 'New Equilibrium Price: NA'
    EQ2Output.innerHTML = 'New Equilibrium Quantity: NA'
    ConsumerSurplus2Output.innerHTML = 'New Consumer Surplus: NA'
    ProducerSurplus2Output.innerHTML = 'New Producer Surplus: NA'
    TotalSurplus2Output.innerHTML = 'New Total Surplus: NA'
    DeadWeightLossOutput.innerHTML = 'Dead Weight Loss: $0'
    TaxRevenueOutput.innerHTML = 'Tax Revenue: NA'
    SubsidyCostOutput.innerHTML = 'Subsidy Cost: NA'
    ShortageOutput.innerHTML = "Good's Shortage: NA"
    SurplusOutput.innerHTML = "Good's Surplus: NA"

    //--------------------------------TAX

    if (ModifierMode == 'Tax') {
        Tax = Number(document.getElementById('TaxInput').value);
        console.log('Tax: $' + Tax);
        console.log(TaxMode)
        //----------------------New Line Positions
        //if tax is producer levied, move supply curve
        //if tax is consume levied, move demand curve boom

        if (TaxMode == 'ProducerLevied') {
            NewSupplyStartY = SupplyStartY + Tax;
            NewSupplyEndY = SupplyEndY + Tax;
            NewSupplyStartX = SupplyStartX;
            NewSupplyEndX = SupplyEndX;

            RealNewSupplyStartY = NewSupplyStartY;
            RealNewSupplyEndY = NewSupplyEndY;
            RealNewSupplyStartX = NewSupplyStartX;
            RealNewSupplyEndX = NewSupplyEndX;
        } else {
            console.log('WORKIGN!!!')
            NewDemandStartY = DemandStartY - Tax;
            NewDemandEndY = DemandEndY - Tax;
            NewDemandStartX = DemandStartX;
            NewDemandEndX = DemandEndX;

            RealNewDemandStartY = NewDemandStartY;
            RealNewDemandEndY = NewDemandEndY;
            RealNewDemandStartX = NewDemandStartX;
            RealNewDemandEndX = NewDemandEndX;
        }

        //--------------------------------Find New Equilibrium
        //M*X - M*EQ = N*X - N*EQ + T
        //M*X - N*X = M*EQ - N*EQ + T
        //M = Demand Slope N = Supply Slope solve with substitution
        var DifferenceOfSlopes = DemandSlope - SupplySlope;
        var DifferenceOfMEQNEQPlusTax = (DemandSlope*EQ - SupplySlope*EQ) + Tax;
        var EQ2 = DifferenceOfMEQNEQPlusTax / DifferenceOfSlopes;
        //I'm A Freaking Genuins 
        // Y = mx - mEQ + EP plug EQ2 into the demand curve
        var EP2 = (DemandSlope * EQ2) - (DemandSlope * EQ) + EP;
        console.log('New Equilibrium Price: ' + EP2);
        console.log('New Equilibrium Quantity: ' + EQ2);

        EP2Display.style.display = 'block'
        EP2Display.innerHTML = '$' + (Math.round(EP2 * 1000) / 1000)
        EP2Output.innerHTML = 'New Equilibrium Price: $' + Math.round(EP2 * 1000) / 1000
        EQ2Display.style.display = 'block'
        EQ2Display.innerHTML = (Math.round(EQ2 * 1000) / 1000)
        EQ2Output.innerHTML = 'New Equilibrium Quantity: ' + Math.round(EQ2 * 1000) / 1000
        //----------------------CALCULATE EP2 & EQ2 LINES (es facil otra)
        EP2StartY = EP2;
        EP2EndY = EP2;
        EP2StartX = 0;
        EP2EndX = EQ2;
        EQ2StartY = 500;
        EQ2EndY = EP2;
        EQ2StartX = EQ2;
        EQ2EndX = EQ2;
        //---------------------------CALCULATE NEW PRODUCER AND CONSUMER SURPLUS
        ConsumerSurplus2 = ((RealDemandStartY - EP2) * EQ2) / 2;
        ProducerSurplus2 = (((EP2 - Tax) - RealSupplyStartY) * EQ2) / 2;
        //If RealSupplyStartY is below X axis, the producer surplus needs to be calculated differently cause producer surplus can't go below x axis
        //IM THE GOAT AGAIN
        if (RealSupplyStartY < 0) {
            ProducerSurplus2 = ProducerSurplus2 + ((RealSupplyStartY * SupplyXIntercept) / 2);
        }
    
        //(round the number to nearest 1000th)
        ConsumerSurplus2Output.innerHTML = 'New Consumer Surplus: $' + Math.round(ConsumerSurplus2 * 1000) / 1000;
        ProducerSurplus2Output.innerHTML = 'New Producer Surplus: $' + Math.round(ProducerSurplus2 * 1000) / 1000;
        console.log('New Consumer Surplus: ' + ConsumerSurplus2);
        console.log('New Producer Surplus: ' + ProducerSurplus2);
        //----------------------------CALCULATE TAX REVENUE
        TaxRevenue = EQ2 * Tax;
        TaxRevenueOutput.innerHTML = 'Tax Revenue: $' + Math.round(TaxRevenue * 1000) / 1000;
        console.log('Tax Revenue: ' + TaxRevenue);
        //---Tax Revenue Visual

        SquareBottom = EP2 - Tax;
        SquareHeight = Tax;
        SquareWidth = EQ2;
        Square.style.backgroundColor = 'orange'
        //----------------------------CALCULATE DEAD WEIGHT LOSS
        DeadWeightLoss = (Tax * (EQ - EQ2)) / 2;
        DeadWeightLossOutput.innerHTML = 'Dead Weight Loss: $' + Math.round(DeadWeightLoss * 1000) / 1000;
        console.log('Dead Weight Loss: ' + DeadWeightLoss);

        DWLX1 = EQ2;
        DWLY1 = EP2 - Tax;
        DWLX2 = EQ2;
        DWLY2 = EP2;
        DWLX3 = EQ;
        DWLY3 = EP;
        //----------------------------NEW TOTAL SURPLUS
        TotalSurplus2 = TotalSurplus - DeadWeightLoss;

        TotalSurplus2Output.innerHTML = 'New Total Surplus: $' + Math.round(TotalSurplus2 * 1000) / 1000;
        console.log('New Total Surplus: ' + TotalSurplus2);
    } else if (ModifierMode == 'Subsidy') { //--------------------------------SUBSIDY
        Subsidy = Number(document.getElementById('SubsidyInput').value);
        console.log('Subsidy: $' + Subsidy);

        //----------------------New Line Positions
        NewSupplyStartY = SupplyStartY - Subsidy;
        NewSupplyEndY = SupplyEndY - Subsidy;
        NewSupplyStartX = SupplyStartX;
        NewSupplyEndX = SupplyEndX;

        RealNewSupplyStartY = NewSupplyStartY;
        RealNewSupplyEndY = NewSupplyEndY;
        RealNewSupplyStartX = NewSupplyStartX;
        RealNewSupplyEndX = NewSupplyEndX;
        //--------------------------------Find New Equilibrium
        //M*X - M*EQ = N*X - N*EQ - S
        //M*X - N*X = M*EQ - N*EQ - S
        //M = Demand Slope N = Supply Slope solve with substitution
        var DifferenceOfSlopes = DemandSlope - SupplySlope;
        var DifferenceOfMEQNEQPlusTax = (DemandSlope*EQ - SupplySlope*EQ) - Subsidy;
        var EQ2 = DifferenceOfMEQNEQPlusTax / DifferenceOfSlopes;
        //I'm A Freaking Genuins 
        // Y = mx - mEQ + EP plug EQ2 into the demand curve
        var EP2 = (DemandSlope * EQ2) - (DemandSlope * EQ) + EP;
        console.log('New Equilibrium Price: ' + EP2);
        console.log('New Equilibrium Quantity: ' + EQ2);

        EP2Display.style.display = 'block'
        EP2Display.innerHTML = '$' + (Math.round(EP2 * 1000) / 1000)
        EP2Output.innerHTML = 'New Equilibrium Price: $' + Math.round(EP2 * 1000) / 1000
        EQ2Display.style.display = 'block'
        EQ2Display.innerHTML = (Math.round(EQ2 * 1000) / 1000)
        EQ2Output.innerHTML = 'New Equilibrium Quantity: ' + Math.round(EQ2 * 1000) / 1000
        //----------------------CALCULATE EP2 & EQ2 LINES (es facil otra)
        EP2StartY = EP2;
        EP2EndY = EP2;
        EP2StartX = 0;
        EP2EndX = EQ2;
        EQ2StartY = 500;
        EQ2EndY = EP2;
        EQ2StartX = EQ2;
        EQ2EndX = EQ2;
        //---------------------------CALCULATE NEW PRODUCER AND CONSUMER SURPLUS
        // //check if DemandStartY is inside the subsidy zone cause things mess up if that happens
        // if (DemandStartY > (EP2 + Subsidy)) {
        //     //EP2 + S = M*X - M*EQ + EP (plug correct Y cord into Demand equation cause we need to)
        //     //(EP2 + S + M*EQ _ EP0) / M = X
        //     var ConsumerSurplusXValue = (EP2 + Subsidy + (DemandSlope * EQ) - EP) / DemandSlope;
        //     ConsumerSurplus2 = ((RealDemandStartY - (EP2 + Subsidy)) * ConsumerSurplusXValue) / 2;
        // } else {
        //     ConsumerSurplus2 = 0;
        // }
        // //Also do the same for Supply equation :-)
        // if (SupplyStartY < EP2) {
        //     var ProducerSurplusXValue = (EP2 + (SupplySlope * EQ) - EP) / SupplySlope;
        //     ProducerSurplus2 = ((EP2 - RealSupplyStartY) * ProducerSurplusXValue) / 2;
        //     //If RealSupplyStartY is below X axis, the producer surplus needs to be calculated differently cause producer surplus can't go below x axis
        //     //IM THE GOAT AGAIN
        //     if (RealSupplyStartY < 0) {
        //         ProducerSurplus2 = ProducerSurplus2 + ((RealSupplyStartY * SupplyXIntercept) / 2);
        //     }
        // } else {
        //     ProducerSurplus2 = 0;
        // }
        //alr i was solving for the wrong area but i think this code is sick so i keep it

        ConsumerSurplus2 = ((RealDemandStartY - EP2) * EQ2) / 2;
        ProducerSurplus2 = (((EP2 + Subsidy) - RealSupplyStartY) * EQ2) / 2;
        //If RealSupplyStartY is below X axis, the producer surplus needs to be calculated differently cause producer surplus can't go below x axis
        //IM THE GOAT AGAIN
        if (RealSupplyStartY < 0) {
            ProducerSurplus2 = ProducerSurplus2 + ((RealSupplyStartY * SupplyXIntercept) / 2);
        }

        //(round the number to nearest 1000th)
        ConsumerSurplus2Output.innerHTML = 'New Consumer Surplus: $' + Math.round(ConsumerSurplus2 * 1000) / 1000;
        ProducerSurplus2Output.innerHTML = 'New Producer Surplus: $' + Math.round(ProducerSurplus2 * 1000) / 1000;
        console.log('New Consumer Surplus: ' + ConsumerSurplus2);
        console.log('New Producer Surplus: ' + ProducerSurplus2);
        //----------------------------CALCULATE SUBSIDY COST
        SubsidyCost = EQ2 * Subsidy;
        SubsidyCostOutput.innerHTML = 'Subsidy Cost: $' + Math.round(SubsidyCost * 1000) / 1000;
        console.log('Subsidy Cost: ' + SubsidyCost);
        //---Subsidy Cost Visual

        SquareBottom = EP2;
        SquareHeight = Subsidy;
        SquareWidth = EQ2;
        Square.style.backgroundColor = 'blueviolet'
        //----------------------------CALCULATE DEAD WEIGHT LOSS
        DeadWeightLoss = (Subsidy * (EQ2 - EQ)) / 2;
        DeadWeightLossOutput.innerHTML = 'Dead Weight Loss: $' + Math.round(DeadWeightLoss * 1000) / 1000;
        console.log('Dead Weight Loss: ' + DeadWeightLoss);

        DWLX1 = EQ;
        DWLY1 = EP;
        DWLX2 = EQ2;
        DWLY2 = EP2;
        DWLX3 = EQ2;
        DWLY3 = EP2 + Subsidy;
        //-----------------------------NEW TOTAL SURPLUS
        TotalSurplus2 = TotalSurplus - DeadWeightLoss;

        TotalSurplus2Output.innerHTML = 'New Total Surplus: $' + Math.round(TotalSurplus2 * 1000) / 1000;
        console.log('New Total Surplus: ' + TotalSurplus2);
    } else if (ModifierMode == 'Price Ceiling') { //----------------------------PRICSE CEILING
        PriceCeiling = Number(document.getElementById('PriceCeilingInput').value);
        console.log('Price Ceiling: $' + PriceCeiling)
        PriceCeilingLine.setAttribute('stroke-width', 4);
        
        RealPriceCeiling = PriceCeiling;
        //-------------------------------FIND QUANTITY SUPPLIED POINT AND MORE IMPORTANT POINTS
        //plug price ceiling as Y into supply curve equation boom
        //this variable is to find producer surplus
        var QuantitySuppliedX = (RealPriceCeiling + (SupplySlope * EQ) - EP) / SupplySlope;
        //This variable is used to find consumer surplus
        var DemandIntersectY = (DemandSlope * QuantitySuppliedX) - (DemandSlope * EQ) + EP;
        //---------------------------CALCULATE NEW PRODUCER AND CONSUMER SURPLUS
        //For this consumer surplus it needs to be a box plus a triangle think abt it
        
        ConsumerSurplus2 = (QuantitySuppliedX * (DemandIntersectY - PriceCeiling)) + ((RealDemandStartY - DemandIntersectY) * QuantitySuppliedX) / 2;
        ProducerSurplus2 = ((RealPriceCeiling - RealSupplyStartY) * QuantitySuppliedX) / 2;
        //If RealSupplyStartY is below X axis, the producer surplus needs to be calculated differently cause producer surplus can't go below x axis
        //IM THE GOAT AGAIN
        if (RealSupplyStartY < 0) {
            ProducerSurplus2 = ProducerSurplus2 + ((RealSupplyStartY * SupplyXIntercept) / 2);
        }

        //Check if Price Ceiling is actually binding
        if (RealPriceCeiling >= EP) {
            ConsumerSurplus2 = ConsumerSurplus;
            ProducerSurplus2 = ProducerSurplus;
        }

        //(round the number to nearest 1000th)
        ConsumerSurplus2Output.innerHTML = 'New Consumer Surplus: $' + Math.round(ConsumerSurplus2 * 1000) / 1000;
        ProducerSurplus2Output.innerHTML = 'New Producer Surplus: $' + Math.round(ProducerSurplus2 * 1000) / 1000;
        console.log('New Consumer Surplus: ' + ConsumerSurplus2);
        console.log('New Producer Surplus: ' + ProducerSurplus2);
        //----------------------------CALCULATE DEAD WEIGHT LOSS
        DeadWeightLoss = ((DemandIntersectY - RealPriceCeiling) * (EQ - QuantitySuppliedX)) / 2;
        
        //Check if Price Ceiling is actually binding
        if (PriceCeiling >= EP) {
            DeadWeightLoss = 0;
        }
        DeadWeightLossOutput.innerHTML = 'Dead Weight Loss: $' + Math.round(DeadWeightLoss * 1000) / 1000;
        console.log('Dead Weight Loss: ' + DeadWeightLoss);

        DWLX1 = QuantitySuppliedX;
        DWLY1 = RealPriceCeiling;
        DWLX2 = QuantitySuppliedX;
        DWLY2 = DemandIntersectY;
        DWLX3 = EQ;
        DWLY3 = EP;
        //Check if Price Ceiling is actually binding
        if (RealPriceCeiling >= EP) {
            DWLX1 = 0;
            DWLY1 = 0;
            DWLX2 = 0;
            DWLY2 = 0;
            DWLX3 = 0;
            DWLY3 = 0;
        }

        //-----------------------------NEW TOTAL SURPLUS
        TotalSurplus2 = ConsumerSurplus2 + ProducerSurplus2;

        TotalSurplus2Output.innerHTML = 'New Total Surplus: $' + Math.round(TotalSurplus2 * 1000) / 1000;
        console.log('New Total Surplus: ' + TotalSurplus2);
        //----------------------------GOOD'S SHORTAGE
        var QuantityDemandedX = (RealPriceCeiling + (DemandSlope * EQ) - EP) / DemandSlope;
        Shortage = QuantityDemandedX - QuantitySuppliedX
        //Check if Price Ceiling is actually binding
        if (RealPriceCeiling >= EP) {
            Shortage = 0;
        }

        ShortageOutput.innerHTML = "Good's Shortage: " + Math.round(Shortage * 1000) / 1000 + " Units";
        console.log("Good's Shortage: " + Shortage);
    } else if (ModifierMode == 'Price Floor') { //----------------------------PRICSE FLOOR
        PriceFloor = Number(document.getElementById('PriceFloorInput').value);
        console.log('Price Floor: $' + PriceFloor)
        PriceFloorLine.setAttribute('stroke-width', 4);
        
        RealPriceFloor = PriceFloor;
        //-------------------------------FIND QUANTITY SUPPLIED POINT AND MORE IMPORTANT POINTS
        //plug price ceiling as Y into supply curve equation boom
        //this variable is to find producer surplus
        var QuantityDemandedX = (RealPriceFloor + (DemandSlope * EQ) - EP) / DemandSlope;
        //This variable is used to find consumer surplus
        var SupplyIntersectY = (SupplySlope * QuantityDemandedX) - (SupplySlope * EQ) + EP;
        //---------------------------CALCULATE NEW PRODUCER AND CONSUMER SURPLUS
        ConsumerSurplus2 = ((RealDemandStartY - RealPriceFloor) * QuantityDemandedX) / 2;
        //For this producer surplus it needs to be a box plus a triangle think abt it
        ProducerSurplus2 = (QuantityDemandedX * (RealPriceFloor - SupplyIntersectY)) + ((SupplyIntersectY - RealSupplyStartY) * QuantityDemandedX) / 2;
        //If RealSupplyStartY is below X axis, the producer surplus needs to be calculated differently cause producer surplus can't go below x axis
        //IM THE GOAT AGAIN
        if (RealSupplyStartY < 0) {
            ProducerSurplus2 = ProducerSurplus2 + ((RealSupplyStartY * SupplyXIntercept) / 2);
        }

        //Check if Price Ceiling is actually binding
        if (RealPriceFloor <= EP) {
            ConsumerSurplus2 = ConsumerSurplus;
            ProducerSurplus2 = ProducerSurplus;
        }

        //Check if price floor is super duper high
        if (RealPriceFloor >= DemandStartY) {
            ProducerSurplus2 = 0;
            ConsumerSurplus2 = 0;
        }

        //(round the number to nearest 1000th)
        ConsumerSurplus2Output.innerHTML = 'New Consumer Surplus: $' + Math.round(ConsumerSurplus2 * 1000) / 1000;
        ProducerSurplus2Output.innerHTML = 'New Producer Surplus: $' + Math.round(ProducerSurplus2 * 1000) / 1000;
        console.log('New Consumer Surplus: ' + ConsumerSurplus2);
        console.log('New Producer Surplus: ' + ProducerSurplus2);
        //----------------------------CALCULATE DEAD WEIGHT LOSS
        DeadWeightLoss = ((RealPriceFloor - SupplyIntersectY) * (EQ - QuantityDemandedX)) / 2;
        
        //Check if Price Ceiling is actually binding
        if (RealPriceFloor <= EP) {
            DeadWeightLoss = 0;
        }
        //Check if price floor is super duper big
        if (RealPriceFloor >= DemandStartY) {
            DeadWeightLoss = ProducerSurplus + ConsumerSurplus;
        }
        DeadWeightLossOutput.innerHTML = 'Dead Weight Loss: $' + Math.round(DeadWeightLoss * 1000) / 1000;
        console.log('Dead Weight Loss: ' + DeadWeightLoss);

        DWLX1 = QuantityDemandedX;
        DWLY1 = RealPriceFloor;
        DWLX2 = QuantityDemandedX;
        DWLY2 = SupplyIntersectY;
        DWLX3 = EQ;
        DWLY3 = EP;
        //Check if Price Ceiling is actually binding
        if (RealPriceFloor <= EP) {
            DWLX1 = 0;
            DWLY1 = 0;
            DWLX2 = 0;
            DWLY2 = 0;
            DWLX3 = 0;
            DWLY3 = 0;
        }

        //-----------------------------NEW TOTAL SURPLUS
        TotalSurplus2 = ConsumerSurplus2 + ProducerSurplus2;

        TotalSurplus2Output.innerHTML = 'New Total Surplus: $' + Math.round(TotalSurplus2 * 1000) / 1000;
        console.log('New Total Surplus: ' + TotalSurplus2);
        //----------------------------GOOD'S SURPLUS
        var QuantitySuppliedX = (RealPriceFloor + (SupplySlope * EQ) - EP) / SupplySlope;
        Surplus = QuantitySuppliedX - QuantityDemandedX;
        //Check if Price Floor is actually binding
        if (RealPriceFloor <= EP) {
            Surplus = 0;
        }

        SurplusOutput.innerHTML = "Good's Surplus: " + Math.round(Surplus * 1000) / 1000 + " Units";
        console.log("Good's Surplus: " + Surplus);
    }
    //----------------push all variables into graph array to store it
    GraphNumber = CurrentGraphNumber;
    GraphName = GraphNameInput.value;
    StoreEP = EP;
    StoreEQ = EQ;
    StoreSupplyElasticity = SupplyElasticity;
    StoreDemandElasticity = DemandElasticity;
    StoreModifierMode = ModifierMode;
    if (ModifierMode == 'Tax') {
        StoreModifierValue = Tax;
        StoreTaxMode = TaxMode;
    } else if (ModifierMode == 'Subsidy') {
        StoreModifierValue = Subsidy;
        StoreTaxMode = 'None';
    } else if (ModifierMode == 'Price Ceiling') {
        StoreModifierValue = RealPriceCeiling;
        StoreTaxMode = 'None';
    } else if (ModifierMode == 'Price Floor') {
       StoreModifierValue = RealPriceFloor;
       StoreTaxMode = 'None';
    } else {
        StoreModifierValue = 'None';
        StoreTaxMode = 'None';
    }
    
    Graph = [
        GraphNumber,
        GraphName,
        StoreEP, 
        StoreEQ,
        StoreSupplyElasticity,
        StoreDemandElasticity,
        StoreModifierMode,
        StoreModifierValue,
        StoreTaxMode
    ]
    //Index through GraphArrays just like roblox yooo
    //this actually updates the grapharrays array
    for (var i = 0; i < GraphsArray.length; i++) {
        if (GraphsArray[i][0] == CurrentGraphNumber) {
            GraphsArray[i] = Graph;
        }
    }
    //Index through all children of Graph Scroll Window to change the name
    //of the graph in the scroll window
    for (var i = 0; i < GraphScrollWindow.children.length; i++) {
        if (GraphScrollWindow.children[i].id == 'Graph' + CurrentGraphNumber + 'Button') {
            GraphScrollWindow.children[i].innerHTML = GraphName;
        }
        //I cant believe this actually works js is so cool first try heheehheheje
    }

    console.log(GraphsArray);
        
    drawGraphLines();
}
function drawGraphLines(){
    //Have to do this bc svg line is weird and inverted Y.
    DemandCurve.setAttribute('y1', (500 - DemandStartY));
    DemandCurve.setAttribute('y2', (500 - DemandEndY));
    DemandCurve.setAttribute('x1', DemandStartX);
    DemandCurve.setAttribute('x2', DemandEndX);

    SupplyCurve.setAttribute('y1', (500 - SupplyStartY))
    SupplyCurve.setAttribute('y2', (500 - SupplyEndY));
    SupplyCurve.setAttribute('x1', SupplyStartX);
    SupplyCurve.setAttribute('x2', SupplyEndX);

    //--------------------Equilibrium Lines
    EPLine.setAttribute('y1', (500 - EPStartY));
    EPLine.setAttribute('y2', (500 - EPEndY));
    EPLine.setAttribute('x1', EPStartX);
    EPLine.setAttribute('x2', EPEndX);
    EQLine.setAttribute('y1', EQStartY);
    EQLine.setAttribute('y2', (500 - EQEndY));
    EQLine.setAttribute('x1', EQStartX);
    EQLine.setAttribute('x2', EQEndX);
    EPDisplay.style.top = (470 - EPEndY) + 'px'; //Is 470 cause it aligns better
    EQDisplay.style.right = (500 - EQEndX) + 'px';

    //--------------------New Supply & Demand Curves
    NewSupplyCurve.setAttribute('y1', (500 - NewSupplyStartY));
    NewSupplyCurve.setAttribute('y2', (500 - NewSupplyEndY));
    NewSupplyCurve.setAttribute('x1', NewSupplyStartX);
    NewSupplyCurve.setAttribute('x2', NewSupplyEndX);

    NewDemandCurve.setAttribute('y1', (500 - NewDemandStartY));
    NewDemandCurve.setAttribute('y2', (500 - NewDemandEndY));
    NewDemandCurve.setAttribute('x1', NewDemandStartX);
    NewDemandCurve.setAttribute('x2', NewDemandEndX);

    //--------------------New Equilibrium Lines
    EP2Line.setAttribute('y1', (500 - EP2StartY));
    EP2Line.setAttribute('y2', (500 - EP2EndY));
    EP2Line.setAttribute('x1', EP2StartX);
    EP2Line.setAttribute('x2', EP2EndX);
    EQ2Line.setAttribute('y1', EQ2StartY);
    EQ2Line.setAttribute('y2', (500 - EQ2EndY));
    EQ2Line.setAttribute('x1', EQ2StartX);
    EQ2Line.setAttribute('x2', EQ2EndX);
    EP2Display.style.top = (480 - EP2EndY) + 'px'; //Is 480 cause it aligns better
    EQ2Display.style.right = (500 - EQ2EndX) + 'px';
    
    //---------------------Square (This should be a polygon like the triangle but wtv)
    Square.style.bottom = SquareBottom + 'px';
    Square.style.height = SquareHeight + 'px';
    Square.style.width = SquareWidth + 'px'; 

    //---------------------DWL triangle (this is awful I should've done an array)
    DWLZone.setAttribute('points', DWLX1 + ',' + (500-DWLY1) + ' ' + DWLX2 + ',' + (500-DWLY2) + ' ' + DWLX3 + ',' + (500-DWLY3));

    //-------------------Price Ceiling Line
    PriceCeilingLine.setAttribute('y1', (500 - PriceCeiling));
    PriceCeilingLine.setAttribute('y2', (500 - PriceCeiling));
    PriceCeilingLine.setAttribute('x1', 0);
    PriceCeilingLine.setAttribute('x2', 500);
    //-------------------Price Floor Line
    PriceFloorLine.setAttribute('y1', (500 - PriceFloor));
    PriceFloorLine.setAttribute('y2', (500 - PriceFloor));
    PriceFloorLine.setAttribute('x1', 0);
    PriceFloorLine.setAttribute('x2', 500);
}
function zoomFunction(ZoomType){
    if (ZoomType == 'Zoom In') {
        zoom = 1.25;
    } else {
        zoom = 0.75;
    }

    DemandStartY *= zoom;
    DemandEndY *= zoom;
    DemandStartX *= zoom;
    DemandEndX *= zoom;

    SupplyStartY *= zoom;
    SupplyEndY *= zoom;
    SupplyStartX *= zoom;
    SupplyEndX *= zoom;

    EPStartY *= zoom;
    EPEndY *= zoom;
    EPStartX *= zoom;
    EPEndX *= zoom;
    //No EQStartY because it needs to stay at 500
    EQEndY *= zoom;
    EQStartX *= zoom;
    EQEndX *= zoom;

    NewSupplyStartY *= zoom;
    NewSupplyEndY *= zoom;
    NewSupplyStartX *= zoom;
    NewSupplyEndX *= zoom;

    NewDemandStartY *= zoom;
    NewDemandEndY *= zoom;
    NewDemandStartX *= zoom;
    NewDemandEndX *= zoom;

    EP2StartY *= zoom;
    EP2EndY *= zoom;
    EP2StartX *= zoom;
    EP2EndX *= zoom;
    //No EQ2StartY because it needs to stay at 500
    EQ2EndY *= zoom;
    EQ2StartX *= zoom;
    EQ2EndX *= zoom;

    SquareBottom *= zoom;
    SquareHeight *= zoom;
    SquareWidth *= zoom;

    DWLX1 *= zoom;
    DWLX2 *= zoom;
    DWLX3 *= zoom;
    DWLY1 *= zoom;
    DWLY2 *= zoom;
    DWLY3 *= zoom;

    PriceCeiling *= zoom;
    PriceFloor *= zoom;

    drawGraphLines();
}
function moveFunction(MoveType){
    if (MoveType == 'Move Up') {
        move = 50;
    } else {
        move = -50;
    }

    DemandStartY += move;
    DemandEndY += move;

    SupplyStartY += move;
    SupplyEndY += move;

    EPStartY += move;
    EPEndY += move;
    //No EQStartY because it needs to stay at 500
    EQEndY += move;

    NewSupplyStartY += move;
    NewSupplyEndY += move;

    NewDemandStartY += move;
    NewDemandEndY += move;

    EP2StartY += move;
    EP2EndY += move;
    //No EQ2StartY because it needs to stay at 500
    EQ2EndY += move;

    SquareBottom += move;

    DWLY1 += move;
    DWLY2 += move;
    DWLY3 += move;

    PriceCeiling += move;
    PriceFloor += move;

    drawGraphLines();
}
//---------------------------------------------------------------BUTTON CLICKS

SubmitButton.addEventListener("click", submitButtonClicked);
function submitButtonClicked() {
    console.log(ModifierMode);
        //this variable checks if the modifiers are nice numbres that work
        var checkModifierValues = false;

        if (ModifierMode == 'None') {
           checkModifierValues = true 
        } else if (ModifierMode == 'Tax') {
            if (document.getElementById('TaxInput').value > 0) {
                checkModifierValues = true;
            }
        } else if (ModifierMode == 'Subsidy') {
            if (document.getElementById('SubsidyInput').value > 0) {
                checkModifierValues = true;
            }
        } else if (ModifierMode == 'Price Ceiling') {
            if (document.getElementById('PriceCeilingInput').value > 0) {
                checkModifierValues = true;
            }
        } else if (ModifierMode == 'Price Floor') {
            if (document.getElementById('PriceFloorInput').value > 0) {
                checkModifierValues = true;
            }
        }

    if ((document.getElementById('EP input').value > 0) &
    (document.getElementById('EQ input').value > 0) &
    (document.getElementById('Supply Elasticity').value > 0) & 
    (document.getElementById('Demand Elasticity').value > 0) &
    (checkModifierValues) & !(GraphNameInput.value.trim() == '')) {
        
        updateGraph();
        document.getElementById('ZoomInButton').style.display = 'inline'
        document.getElementById('ZoomOutButton').style.display = 'inline'     
        document.getElementById('MoveDownButton').style.display = 'inline'
        document.getElementById('MoveUpButton').style.display = 'inline'
        document.getElementById('Outputs').style.display = 'block'
        document.getElementById('ModifiersTitle').style.display = 'block'
        document.getElementById('Modifiers').style.display = 'inline-block'
        document.getElementById('OutputsTitle').style.display = 'block'
        document.getElementById('ErrorLabel').style.display = 'none'    

        GraphNameDisplay.innerHTML = document.getElementById('NameInput').value;
    } else {
        document.getElementById('ErrorLabel').style.display = 'inline'
    }
}
ZoomInButton.addEventListener("click", () => {
    zoomFunction('Zoom In');
})
ZoomOutButton.addEventListener("click", () => {
    zoomFunction('Zoom Out');
})
MoveUpButton.addEventListener("click", () => {
    moveFunction('Move Up');
})
MoveDownButton.addEventListener("click", () => {
    moveFunction('Move Down');
})

//Hide and Show Modifier menues
Modifiers.addEventListener('change', (event) => {

    hideAllModifiers();
    ModifierMode = event.target.value;

    if (event.target.value == 'Tax') {
        TaxInputs.style.display = 'block'
    } else if (event.target.value == 'Subsidy') {
       SubsidyInputs.style.display = 'block'
    } else if (event.target.value == 'Price Ceiling') {
        PriceCeilingInputs.style.display = 'block'
    } else if (event.target.value == 'Price Floor') {
        PriceFloorInputs.style.display = 'block'
    }
})
function hideAllModifiers() {
    TaxInputs.style.display = 'none'
    SubsidyInputs.style.display = 'none'
    PriceCeilingInputs.style.display = 'none'
    PriceFloorInputs.style.display = 'none'
}
//SelectTaxMode
TaxModes.addEventListener('change', (event) => {
    TaxMode = event.target.value;
    console.log(TaxMode)
})
//---------------------------New Graph Button
NewGraphButton.addEventListener('click', newGraphFunction)
function newGraphFunction() {
    TotalGraphNumber ++;
    CurrentGraphNumber = TotalGraphNumber;

    //Create new Graph Selection Button
    clone = TemplateButton.cloneNode(true);
    GraphScrollWindow.appendChild(clone);
    clone.style.display = 'inline-block'
    clone.innerHTML = 'Graph ' + CurrentGraphNumber;
    clone.id = 'Graph' + TotalGraphNumber + 'Button';
    console.log('New Graph Id: ' + clone.id);

    //Visual changes
    //REMEMBER YOU HAVE TO USE . FOR QUERY SELECTOR AGJSOIEFJASDL
    document.querySelectorAll('.SelectGraphButton').forEach(element => {
        element.style.backgroundColor = 'black';
    });

    clone.style.backgroundColor = 'orangered'

    //Creating new graph in graphsarray
    GraphNumber = CurrentGraphNumber;
    GraphName = 'Graph ' + CurrentGraphNumber;
    StoreEP = DefaultEP;
    StoreEQ = DefaultEQ;
    StoreSupplyElasticity = DefaultSupplyElasticity;
    StoreDemandElasticity = DefaultDemandElasticity;
    StoreModifierMode = 'none';
    StoreModifierValue = 'none';
    StoreTaxMode = 'none';

    Graph = [
        GraphNumber,
        GraphName,
        StoreEP, 
        StoreEQ,
        StoreSupplyElasticity,
        StoreDemandElasticity,
        StoreModifierMode,
        StoreModifierValue,
        StoreTaxMode
    ]
    GraphsArray.push(Graph);
    console.log(GraphsArray);

    //set input values to the default ones yay
    GraphNameInput.value = 'Graph ' + CurrentGraphNumber;
    document.getElementById('EP input').value = DefaultEP;
    document.getElementById('EQ input').value = DefaultEQ;
    document.getElementById('Supply Elasticity').value = DefaultSupplyElasticity;
    document.getElementById('Demand Elasticity').value = DefaultDemandElasticity;

    ModifierMode = 'None'
    //visual changes to modifiers
    Modifiers.value = 'None'
    hideAllModifiers();
    //set graph name to the right name
    GraphNameDisplay.innerHTML = 'Graph ' + CurrentGraphNumber;
    
    // Adding an event listener to the new button
    clone.addEventListener('click', changeGraphFunction);

    //update graph
    updateGraph()
}
//--------------Change Graph button

function changeGraphFunction() {
    //Visual changes
    //REMEMBER YOU HAVE TO USE . FOR QUERY SELECTOR AGJSOIEFJASDL
    document.querySelectorAll('.SelectGraphButton').forEach(element => {
        element.style.backgroundColor = 'black';
    });

    this.style.backgroundColor = 'orangered'

    var GraphChosen = this.id;
    console.log('Chosen Graph Id: ' + GraphChosen);
    //filter the Id for only numbers to get the graph number boom
    //okay filtering for a number is hard so I just slice the string where the number is
    var GraphNumberChosen = (GraphChosen.slice(5,6));
    console.log('Chosen graph number: ' + GraphNumberChosen);

    CurrentGraphNumber = GraphNumberChosen;

    //Apply saved data in the array to the graph
    //ALSO MINUS ONE BECAUSE ARRAYS START AT ZERO!!!!!!!!!!!!!!!!!!!!!!
    GraphNameInput.value = GraphsArray[GraphNumberChosen - 1][1];
    document.getElementById('EP input').value = GraphsArray[GraphNumberChosen - 1][2];
    document.getElementById('EQ input').value = GraphsArray[GraphNumberChosen - 1][3];
    document.getElementById('Supply Elasticity').value = GraphsArray[GraphNumberChosen - 1][4];
    document.getElementById('Demand Elasticity').value = GraphsArray[GraphNumberChosen - 1][5];
    ModifierMode = GraphsArray[GraphNumberChosen - 1][6];
    Modifiers.value = GraphsArray[GraphNumberChosen - 1][6];
    //Visual changes to modifiers and modifier value
    hideAllModifiers();
    if (ModifierMode == 'Tax') {
        TaxInputs.style.display = 'block'
        document.getElementById('TaxInput').value = GraphsArray[GraphNumberChosen - 1][7];
    } else if (ModifierMode == 'Subsidy') {
       SubsidyInputs.style.display = 'block'
       document.getElementById('SubsidyInput').value = GraphsArray[GraphNumberChosen - 1][7];
    } else if (ModifierMode == 'Price Ceiling') {
        PriceCeilingInputs.style.display = 'block'
        document.getElementById('PriceCeilingInput').value = GraphsArray[GraphNumberChosen - 1][7];
    } else if (ModifierMode == 'Price Floor') {
        PriceFloorInputs.style.display = 'block'
        document.getElementById('PriceFloorInput').value = GraphsArray[GraphNumberChosen - 1][7];
    }
    //Tax Mode
    if (GraphsArray[GraphNumberChosen - 1][8] == 'ProducerLevied') {
        TaxMode = 'ProducerLevied'
        TaxModes.value = 'ProducerLevied'
    } else {
        TaxMode = 'ConsumerLevied'
        TaxModes.value = 'ConsumerLevied'
    }

    GraphNameDisplay.innerHTML = GraphsArray[GraphNumberChosen - 1][1];

    //update graph
    updateGraph();
}

// Update the graph at the beginning
submitButtonClicked();