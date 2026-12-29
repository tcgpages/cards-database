import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "ペラップG" },
	illustrator: "Yusuke Ishikawa",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],
	stage: "Basic",
	level: 49,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "かくらんスパイ" },
			effect: { ja: "自分の番に、このカードを手札からベンチに出したとき、1回使える。相手の山札のカードを上から4枚見て、好きな順番に入れ替えて、その山札の上にもどす。" },
		},
	],

	attacks: [
		{
			name: { ja: "さぐってずらかる" },
			cost: [],
			effect: { ja: "自分の山札の「トレーナー」を1枚、相手プレイヤーに見せてから、手札に加える。自分と自分についているすべてのカードを、自分の山札にもどす。その後、山札を切る。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677633,
				tcgplayer: 607445,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 677633,
				tcgplayer: 607445,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [441],
	suffix: "SP",
}

export default card
