import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "ミュウツーGX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 190,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "GX",

	attacks: [
		{
			name: { ja: "フルバースト" },
			damage: "30×",
			cost: ["Psychic"],
			effect: { ja: "このポケモンについているエネルギーの数×30ダメージ。" },
		},
		{
			name: { ja: "ちょうきゅうしゅう" },
			damage: 60,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "このポケモンのHPを「30」回復する。" },
		},
		{
			name: { ja: "サイコブレイクGX" },
			damage: 200,
			cost: ["Psychic", "Psychic", "Psychic"],
			effect: { ja: "このワザのダメージは、相手のバトルポケモンにかかっている効果を計算しない。［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564920,
				tcgplayer: 599257,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [150],
}

export default card
