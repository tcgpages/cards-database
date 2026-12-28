import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "トゲチック" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],

	description: { ja: "やさしい ひとの もとへ あらわれて しあわせのこな と よばれる ひかる うもうを ふりまくと いう。" },
	stage: "Stage1",
	evolveFrom: { ja: "トゲピー" },
	level: 23,

	attacks: [
		{
			name: { ja: "スピードひこう" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "てんしのキッス" },
			damage: 50,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手プレイヤーは、のぞむなら、山札からカードを1枚引いてよい。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698642,
				tcgplayer: 606871,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698642,
				tcgplayer: 606871,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [176],
}

export default card
