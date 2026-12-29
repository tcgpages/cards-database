import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "バルチャイ" },
	illustrator: "match",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],

	description: { ja: "翼が 小さいため 飛べない。 進化の ときが 近づくと 自分から ガイコツを 脱ぎ捨てる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ふきとばし" },
			damage: 10,
			cost: ["Darkness"],
			effect: { ja: "相手のバトルポケモンをベンチポケモンと入れ替える。［バトル場に出すポケモンは相手が選ぶ。］" },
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
				cardmarket: 569283,
				tcgplayer: 601430,
			},
		},
	],
	rarity: "Common",
	dexId: [629],
}

export default card
