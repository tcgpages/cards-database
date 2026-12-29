import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "ジバコイルEX" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 180,
	types: ["Lightning"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "エレキボール" },
			damage: 40,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "デュアルバレット" },
			cost: ["Lightning", "Lightning", "Lightning"],
			effect: { ja: "相手のポケモンを2匹選び、それぞれに50ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564333,
				tcgplayer: 603374,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 564333 },
		},
	],
	rarity: "Double rare",
	dexId: [462],
}

export default card
