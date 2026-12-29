import { Card } from "../../../interfaces"
import Set from "../SP4"

const card: Card = {
	set: Set,
	name: { ja: "シャワーズVMAX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 320,
	types: ["Water"],
	stage: "VMAX",
	evolveFrom: { ja: "シャワーズV" },

	attacks: [
		{
			name: { ja: "バブルポッド" },
			cost: ["Colorless"],
			effect: { ja: "自分のトラッシュから水ポケモンを1枚選び、ベンチに出す。その後、自分のトラッシュから水エネルギーを3枚まで選び、出したポケモンにつける。" },
		},
		{
			name: { ja: "ダイゲキリュウ" },
			damage: "100+",
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンにダメカンがのっているなら、100ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564178,
				tcgplayer: 594231,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [134],
}

export default card
