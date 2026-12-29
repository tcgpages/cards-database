import { Card } from "../../../interfaces"
import Set from "../XY8a"

const card: Card = {
	set: Set,
	name: { ja: "フラエッテ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 70,
	types: ["Fairy"],

	description: { ja: "手入れの 行き届いた 花壇の 花が 咲くと 姿を 現して かれんな ダンスで 祝福する。" },
	stage: "Stage1",
	evolveFrom: { ja: "フラベベ" },

	attacks: [
		{
			name: { ja: "アロマセラピー" },
			cost: ["Fairy"],
			effect: { ja: "自分のポケモン全員のHPを、それぞれ「30」回復する。" },
		},
		{
			name: { ja: "マジカルリーフ" },
			damage: "20+",
			cost: ["Fairy", "Fairy"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加し、このポケモンのHPを「20」回復する。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563359,
				tcgplayer: 604007,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563359 },
		},
	],
	rarity: "Common",
	dexId: [670],
}

export default card
