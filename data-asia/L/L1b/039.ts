import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "スリーパー" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "どんなときでも もっている ふりこを きまったリズムで ゆらしている。 ちかよると なぜか ねむくなる。" },
	stage: "Stage1",
	evolveFrom: { ja: "スリープ" },

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ねむりのふりこ" },
			effect: { ja: "自分の番に1回使える。コインを1回投げオモテなら、相手のバトルポケモンをねむりにする。このパワーは、このポケモンが特殊状態なら使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "サイコバレット" },
			damage: 30,
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモン1匹にも、10ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 670032,
				tcgplayer: 608274,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 670032,
				tcgplayer: 608345,
			},
		},
	],
	rarity: "Rare",
	dexId: [97],
}

export default card
