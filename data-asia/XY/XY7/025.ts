import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "キュレムEX" },
	illustrator: "PLANETA",
	category: "Pokemon",
	hp: 180,
	types: ["Water"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "こごえるせかい" },
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "相手のポケモン全員に、それぞれ30ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "アイスキャリバー" },
			damage: 130,
			cost: ["Water", "Water", "Water", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、トラッシュする。次の相手の番、このワザを受けたポケモンは、ワザが使えない。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563537,
				tcgplayer: 603939,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563537 },
		},
	],
	rarity: "Double rare",
	dexId: [646],
}

export default card
