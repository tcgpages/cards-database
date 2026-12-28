import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "クレッフィ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 60,
	types: ["Fairy"],

	description: { ja: "カギを 集める 習性。 敵に 襲われると ジャラジャラと カギを 打ち鳴らして 威嚇する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "カギさがし" },
			cost: ["Fairy"],
			effect: { ja: "自分の山札を上から1枚ずつオモテにして、最初に出た「グッズ」を、相手に見せてから手札に加える。その後、オモテにしたカードをすべて山札にもどし、山札を切る。" },
		},
		{
			name: { ja: "じゃれつく" },
			damage: "20+",
			cost: ["Fairy", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 601962,
				cardmarket: 552984,
			},
		},
	],
	rarity: "Promo",
	dexId: [707],
}

export default card
