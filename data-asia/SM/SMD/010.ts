import { Card } from "../../../interfaces"
import Set from "../SMD"

const card: Card = {
	set: Set,
	name: { ja: "ロケット団のミミッキュGX" },
	illustrator: "Yasuda Shuhei",
	category: "Pokemon",
	hp: 170,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "GX",

	attacks: [
		{
			name: { ja: "つぶやく" },
			damage: 20,
			cost: ["Psychic"],
		},
		{
			name: { ja: "ゴーストクロー" },
			damage: "90+",
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージ追加。" },
		},
		{
			name: { ja: "ばけのかわGX" },
			damage: 100,
			cost: ["Psychic", "Psychic", "Psychic"],
			effect: { ja: "次の相手の番、このポケモンはワザのダメージや効果を受けない。［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 561351,
				tcgplayer: 598639,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [778],
}

export default card
