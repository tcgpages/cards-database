import { Card } from "../../../interfaces"
import Set from "../SVG"

const card: Card = {
	set: Set,
	name: { ja: "ボルケニオン" },
	illustrator: "Nisota Niso",
	category: "Pokemon",
	hp: 130,
	types: ["Fire"],

	description: { ja: "背中の アームから  体内の 水蒸気を 噴射する。  山 ひとつ 吹き飛ばす 威力。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "デュアルターボ" },
			damage: 20,
			cost: ["Fire"],
			effect: { ja: "自分のベンチポケモンを2匹まで選び、トラッシュから「基本炎エネルギー」を1枚ずつつける。" },
		},
		{
			name: { ja: "ヘビーインパクト" },
			damage: 120,
			cost: ["Fire", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 744974,
				tcgplayer: 589066,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [721],
}

export default card
