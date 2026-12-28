import { Card } from "../../../interfaces"
import Set from "../PPD"

const card: Card = {
	set: Set,
	name: { ja: "ミルホッグ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "体内の 発光物質で  目玉や 体を 光らせ  襲ってきた 敵を ひるませる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ミネズミ" },

	attacks: [
		{
			name: { ja: "ファストスナッチ" },
			cost: ["Colorless"],
			effect: { ja: "相手の手札からオモテを見ないで1枚選び、トラッシュする。" },
		},
		{
			name: { ja: "するどいまえば" },
			damage: "30+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604933,
				cardmarket: 568186,
			},
		},
	],
	rarity: "None",
	dexId: [505],
}

export default card
