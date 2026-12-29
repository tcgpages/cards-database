import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "アローラ ガラガラ" },
	illustrator: "Uta",
	category: "Pokemon",
	hp: 120,
	types: ["Psychic"],

	description: { ja: "手にした 骨に 炎を 灯し 仲間を 弔う 踊りを 夜通し 踊りつづける。" },
	stage: "Stage1",
	evolveFrom: { ja: "カラカラ" },

	attacks: [
		{
			name: { ja: "かたきうち" },
			damage: "30+",
			cost: ["Psychic"],
			effect: { ja: "前の相手の番に、ワザのダメージで、自分のポケモンがきぜつしていたなら、90ダメージ追加。" },
		},
		{
			name: { ja: "おにび" },
			damage: 90,
			cost: ["Psychic", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801283,
				tcgplayer: 630201,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [105],
}

export default card
