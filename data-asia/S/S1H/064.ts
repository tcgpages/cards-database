import { Card } from "../../../interfaces"
import Set from "../S1H"

const card: Card = {
	set: Set,
	name: { ja: "ヤミラミV" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 170,
	types: ["Darkness"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "こうみゃくさがし" },
			cost: ["Darkness"],
			effect: { ja: "自分のトラッシュからトレーナーズを1枚選び、相手に見せて、手札に加える。" },
		},
		{
			name: { ja: "マッドネイル" },
			cost: ["Darkness", "Darkness"],
			effect: { ja: "相手のバトルポケモンにのっているダメカンの数×60ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 568490 },
		},
	],
	regulationMark: "D",
	rarity: "Ultra Rare",
	dexId: [302],
}

export default card
