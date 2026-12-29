import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "エーフィGX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 200,
	types: ["Psychic"],
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },
	suffix: "GX",

	attacks: [
		{
			name: { ja: "サイケこうせん" },
			damage: 30,
			cost: ["Psychic"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
		{
			name: { ja: "サイコキネシス" },
			damage: "60+",
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンについているエネルギーの数×30ダメージ追加。" },
		},
		{
			name: { ja: "ディビジョンGX" },
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "ダメカン10個を、相手のポケモンに好きなようにのせる。［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598201,
				cardmarket: 469019,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [196],
}

export default card
