import { Card } from "../../../interfaces"
import Set from "../BW1a"

const card: Card = {
	set: Set,
	name: { ja: "バルチャイ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],

	description: { ja: "翼が 小さいため 飛べない。 進化の ときが 近づくと 自分から ガイコツを 脱ぎ捨てる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ふいをつく" },
			damage: 20,
			cost: ["Darkness"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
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
				cardmarket: 570026,
				tcgplayer: 600841,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 570026,
				tcgplayer: 600841,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [629],
}

export default card
