import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ヘルガーV" },
	illustrator: "Ayaka Yoshida",
	category: "Pokemon",
	hp: 210,
	types: ["Fire"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "やきこがす" },
			damage: 20,
			cost: ["Fire"],
			effect: { ja: "相手のバトルポケモンをやけどにする。" },
		},
		{
			name: { ja: "おとしまえフレイム" },
			damage: "100+",
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "自分のベンチの炎ポケモンにダメカンがのっているなら、100ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 568714 },
		},
	],
	regulationMark: "D",
	rarity: "Holo Rare V",
	dexId: [229],
}

export default card
