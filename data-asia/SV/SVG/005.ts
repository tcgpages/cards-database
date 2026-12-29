import { Card } from "../../../interfaces"
import Set from "../SVG"

const card: Card = {
	set: Set,
	name: { ja: "トロピウス" },
	illustrator: "Taira Akitsu",
	category: "Pokemon",
	hp: 110,
	types: ["Grass"],

	description: { ja: "熱帯の ジャングルに 生息。 首の フサは 甘くて 美味しい。 １年に ２回 実を つける。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "リーフドレイン" },
			damage: 20,
			cost: ["Grass"],
			effect: { ja: "このポケモンのHPを「20」回復する。" },
		},
		{
			name: { ja: "なんごくのかぜ" },
			damage: 130,
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーをすべて、ベンチポケモン1匹につけ替える。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 744968,
				tcgplayer: 589063,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [357],
}

export default card
