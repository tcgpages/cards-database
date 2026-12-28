import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "マンタイン" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "ゆうぜんと うみを およぐ。 たべのこしを ねらった テッポウオが くっついていても きにしていない。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "なかまとおよぐ" },
			cost: ["Water"],
			effect: { ja: "自分の山札の水ポケモンを1枚、相手に見せてから、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "アクアスラッシュ" },
			damage: 40,
			cost: ["Water", "Water"],
			effect: { ja: "次の自分の番、このポケモンはワザを使えない。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669944,
				tcgplayer: 608032,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669944 },
		},
	],
	rarity: "Uncommon",
	dexId: [226],
}

export default card
