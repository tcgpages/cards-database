import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ガラル マッスグマ" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 100,
	types: ["Darkness"],

	description: { ja: "長い舌で 獲物を 挑発。 怒った 相手に 強烈な タックルを おみまい するぞ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ガラル ジグザグマ" },

	attacks: [
		{
			name: { ja: "すてみタックル" },
			damage: 60,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このポケモンにも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568761 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [264],
}

export default card
