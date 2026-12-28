import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "シャワーズ" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "水中での 生活に 適した 体に 進化した。 水に 溶けると 見えなくなる。" },
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "アクアエフェクト" },
			effect: { ja: "このポケモンがいるかぎり、自分の1進化ポケモン全員は、もとのタイプに加え水タイプも持つ。" },
		},
	],

	attacks: [
		{
			name: { ja: "ハイドロスプラッシュ" },
			damage: 70,
			cost: ["Water", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563534,
				tcgplayer: 603986,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563534 },
		},
	],
	rarity: "Common",
	dexId: [134],
}

export default card
