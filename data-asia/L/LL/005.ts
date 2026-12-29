import { Card } from "../../../interfaces"
import Set from "../LL"

const card: Card = {
	set: Set,
	name: { ja: "バルビート" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "とつげきミサイル" },
			cost: ["Grass"],
			effect: { ja: "相手のベンチポケモン1匹に、30ダメージ。自分の場に「イルミーゼ」がいないなら、このワザは失敗。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "ほたるび" },
			damage: 30,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをやけどとこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 668939,
				tcgplayer: 608624,
			},
		},
	],
	rarity: "Common",
	dexId: [313],
}

export default card
