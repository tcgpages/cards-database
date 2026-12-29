import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "リククラゲ" },
	illustrator: "Masako Tomii",
	category: "Pokemon",
	hp: 130,
	types: ["Fighting"],

	description: { ja: "１０本の 触手で 絡みつき 養分を 吸い取って 苦しめる。 裾の ヒダは 珍味で 人気。" },
	stage: "Stage1",
	evolveFrom: { ja: "ノノクラゲ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "もりのぬけみち" },
			effect: { ja: "このポケモンがベンチにいるかぎり、自分のバトルポケモンのにげるためのエネルギーは、2個ぶん少なくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "マッドショット" },
			damage: 80,
			cost: ["Fighting", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801314,
				tcgplayer: 630225,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [949],
}

export default card
