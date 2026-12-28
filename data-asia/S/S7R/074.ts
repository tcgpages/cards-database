import { Card } from "../../../interfaces"
import Set from "../S7R"

const card: Card = {
	set: Set,
	name: { ja: "カイリューV" },
	illustrator: "Atsushi Furusawa",
	category: "Pokemon",
	hp: 230,
	types: ["Dragon"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "ひきさく" },
			damage: 50,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このワザのダメージは、相手のバトルポケモンにかかっている効果を計算しない。" },
		},
		{
			name: { ja: "ドラゴンゲイル" },
			damage: 250,
			cost: ["Water", "Water", "Lightning"],
			effect: { ja: "自分のベンチポケモン全員にも、それぞれ20ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
	],

	weaknesses: [],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 569486 },
		},
	],
	regulationMark: "E",
	rarity: "Ultra Rare",
	dexId: [149],
}

export default card
