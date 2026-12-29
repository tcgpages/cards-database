import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "ヤミカラス" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],

	description: { ja: "輝く 物を 拾っては 秘密の 場所に 隠しておく。 よく ニャースと 奪い合いになる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "おそいかかる" },
			damage: "10+",
			cost: ["Darkness"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。" },
		},
		{
			name: { ja: "つばさでうつ" },
			damage: 30,
			cost: ["Darkness", "Colorless", "Colorless"],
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
				cardmarket: 564008,
				tcgplayer: 603611,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564008 },
		},
	],
	rarity: "Common",
	dexId: [198],
}

export default card
