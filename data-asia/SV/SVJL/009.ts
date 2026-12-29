import { Card } from "../../../interfaces"
import Set from "../SVJL"

const card: Card = {
	set: Set,
	name: { ja: "アルセウスV" },
	illustrator: "N-DESIGN Inc.",
	category: "Pokemon",
	hp: 220,
	types: ["Colorless"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "トリニティチャージ" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分の山札から基本エネルギーを3枚まで選び、自分の「ポケモンV」に好きなようにつける。そして山札を切る。" },
		},
		{
			name: { ja: "パワーエッジ" },
			damage: 130,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 770867,
				tcgplayer: 588630,
			},
		},
	],
	regulationMark: "F",
	rarity: "None",
	dexId: [493],
}

export default card
