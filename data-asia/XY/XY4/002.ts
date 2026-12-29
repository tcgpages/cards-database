import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "モルフォン" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "ばらまかれた りんぷんに 触れると 体の 感覚が おかしくなって まっすぐ 立っていられなくなる。" },
	stage: "Stage1",
	evolveFrom: { ja: "コンパン" },

	attacks: [
		{
			name: { ja: "めまいのかぜ" },
			cost: ["Grass"],
			effect: { ja: "次の相手の番、相手は手札からトレーナーズを出して使うとき、コインを1回投げる。ウラなら、そのカードの効果は使えず、そのカードをトラッシュする。" },
		},
		{
			name: { ja: "もうどくりんぷん" },
			damage: 50,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくとこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563960,
				tcgplayer: 603632,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563960 },
		},
	],
	rarity: "Uncommon",
	dexId: [49],
}

export default card
