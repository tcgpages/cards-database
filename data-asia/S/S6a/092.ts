import { Card } from "../../../interfaces"
import Set from "../S6a"

const card: Card = {
	set: Set,
	name: { ja: "ニンフィアVMAX" },
	illustrator: "Ryota Murayama",
	category: "Pokemon",
	hp: 310,
	types: ["Psychic"],
	stage: "VMAX",
	evolveFrom: { ja: "ニンフィアV" },

	attacks: [
		{
			name: { ja: "プレシャスタッチ" },
			cost: ["Psychic"],
			effect: { ja: "自分の手札からエネルギーを1枚選び、自分のベンチポケモンにつける。その後、そのポケモンのHPを「120」回復する。" },
		},
		{
			name: { ja: "ダイハーモニー" },
			damage: "70+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分のベンチポケモンのタイプの数×30ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570554 },
		},
	],
	regulationMark: "E",
	rarity: "Hyper rare",
	dexId: [700],
}

export default card
