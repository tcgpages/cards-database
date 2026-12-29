import { Card } from "../../../interfaces"
import Set from "../XY8a"

const card: Card = {
	set: Set,
	name: { ja: "ノクタス" },
	illustrator: "match",
	category: "Pokemon",
	hp: 100,
	types: ["Darkness"],

	description: { ja: "砂漠の 旅人の 後ろを 集団で つきまとい 疲れて 動けなく なるのを 待つのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "サボネア" },

	attacks: [
		{
			name: { ja: "くつがえす" },
			damage: 30,
			cost: ["Darkness"],
			effect: { ja: "相手のバトルポケモンについている特殊エネルギーを1個選び、トラッシュする。" },
		},
		{
			name: { ja: "ミサイルばり" },
			damage: "40×",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテの数×40ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563352,
				tcgplayer: 604000,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563352 },
		},
	],
	rarity: "Uncommon",
	dexId: [332],
}

export default card
