import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "ヒヤップ" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "頭の房に ためこんだ 水は 栄養 たっぷり。 尻尾を使って その 水を 草木に かけている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "スプラッシュ" },
			damage: 10,
			cost: ["Water"],
		},
		{
			name: { ja: "みずしぶき" },
			damage: "10+",
			cost: ["Water", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564446,
				tcgplayer: 603179,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564446,
				tcgplayer: 603179,
			},
		},
	],
	rarity: "Common",
	dexId: [515],
}

export default card
