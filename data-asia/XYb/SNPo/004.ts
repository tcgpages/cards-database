import { Card } from "../../../interfaces"
import Set from "../SNPo"

const card: Card = {
	set: Set,
	name: { ja: "オンバット" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "２０万ヘルツの 超音波を 浴びると 屈強な レスラーも 目が 回り 立っていられないのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ふしぎなビーム" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
		{
			name: { ja: "かぜおこし" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563257,
				tcgplayer: 606540,
			},
		},
	],
	rarity: "None",
	dexId: [714],
}

export default card
