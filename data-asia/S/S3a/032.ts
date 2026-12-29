import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "マホイップVMAX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 310,
	types: ["Psychic"],
	stage: "VMAX",
	evolveFrom: { ja: "マホイップV" },

	attacks: [
		{
			name: { ja: "かざりつけ" },
			cost: ["Colorless"],
			effect: { ja: "自分のベンチポケモン全員に、山札から超エネルギーを1枚ずつつける。そして山札を切る。" },
		},
		{
			name: { ja: "キョダイホイッパー" },
			damage: "60×",
			cost: ["Psychic", "Psychic"],
			effect: { ja: "自分の場のポケモンについているエネルギーを好きなだけトラッシュし、その枚数×60ダメージ。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 571905 },
		},
	],
	regulationMark: "D",
	rarity: "Holo Rare VMAX",
	dexId: [869],
}

export default card
