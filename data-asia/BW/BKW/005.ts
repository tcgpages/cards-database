import { Card } from "../../../interfaces"
import Set from "../BKW"

const card: Card = {
	set: Set,
	name: { ja: "バニプッチ" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "朝日を 浴びた 氷柱から 生まれたと されている ポケモン。 マイナス５０度の 息を 吐く。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ゆきとばし" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "このワザのダメージは抵抗力の計算をしない。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604974,
				cardmarket: 567997,
			},
		},
	],
	rarity: "None",
	dexId: [582],
}

export default card
