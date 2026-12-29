import { Card } from "../../../interfaces"
import Set from "../SMM"

const card: Card = {
	set: Set,
	name: { ja: "エーフィ&デオキシスGX" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 260,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "TAG TEAM-GX",

	attacks: [
		{
			name: { ja: "サイコサークル" },
			damage: "10+",
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "自分のベンチの超ポケモンの数×30ダメージ追加。" },
		},
		{
			name: { ja: "クロスディヴィジョンGX" },
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: {
				ja: "ダメカン10個を、相手のポケモンに好きなようにのせる。追加でエネルギーが3個ついているなら、のせるダメカンの数は20個になる。［対戦中、自分はGXワザを1回しか使えない。］",
			},
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564664,
				tcgplayer: 596332,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [196, 386],
}

export default card
