import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "ラプラスGX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 190,
	types: ["Water"],
	stage: "Basic",
	suffix: "GX",

	attacks: [
		{
			name: { ja: "もってくる" },
			cost: ["Water"],
			effect: { ja: "自分の山札を3枚引く。" },
		},
		{
			name: { ja: "ブリザードバーン" },
			damage: 160,
			cost: ["Water", "Water", "Water"],
			effect: { ja: "次の自分の番、このポケモンはワザが使えない。" },
		},
		{
			name: { ja: "れいとうビームGX" },
			damage: 100,
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "相手のバトルポケモンをマヒにする。［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564901,
				tcgplayer: 599238,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [131],
}

export default card
