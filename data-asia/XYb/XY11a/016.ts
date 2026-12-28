import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "フタチマル" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "きびしい 修業の すえ フタチマルごとに 異なる 型の ホタチさばきを 習得する。" },
	stage: "Stage1",
	evolveFrom: { ja: "ミジュマル" },

	attacks: [
		{
			name: { ja: "シェルブレード" },
			damage: "30+",
			cost: ["Water", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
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
				cardmarket: 562634,
				tcgplayer: 603216,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562634 },
		},
	],
	rarity: "Common",
	dexId: [502],
}

export default card
