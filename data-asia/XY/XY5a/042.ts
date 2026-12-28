import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "カバルドン" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 130,
	types: ["Fighting"],

	description: { ja: "体内に ためた 砂を 体の 穴から 噴き上げて 巨大な 竜巻を 作り 攻撃する。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒポポタス" },

	attacks: [
		{
			name: { ja: "レジストデザート" },
			damage: 60,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンは「ポケモンEX」からワザのダメージや効果を受けない。" },
		},
		{
			name: { ja: "すてみタックル" },
			damage: 100,
			cost: ["Fighting", "Fighting", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563876,
				tcgplayer: 603671,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563876,
				tcgplayer: 603671,
			},
		},
	],
	rarity: "Rare",
	dexId: [450],
}

export default card
