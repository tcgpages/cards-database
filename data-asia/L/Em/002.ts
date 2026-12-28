import { Card } from "../../../interfaces"
import Set from "../Em"

const card: Card = {
	set: Set,
	name: { ja: "ムウマージ" },
	illustrator: "Hideaki Hakozaki",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],
	stage: "Stage1",
	evolveFrom: { ja: "ムウマ" },

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "マジカルスイッチ" },
			effect: { ja: "自分の番に1回使える。自分のポケモンについている超エネルギーを1個、自分の別のポケモンにつけ替える。このパワーは、このポケモンが特殊状態なら使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ねんどうは" },
			damage: 30,
			cost: ["Psychic"],
			effect: { ja: "ダメカンがのっている相手のベンチポケモン全員にも、それぞれ10ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 669155,
				tcgplayer: 608717,
			},
		},
	],
	rarity: "None",
	dexId: [429],
}

export default card
