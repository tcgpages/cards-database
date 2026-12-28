import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "カチコール" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "体を 覆う 氷が 敵の 攻撃を 防ぐ。 割られても 冷気で すぐに 氷を 張る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ふみならす" },
			cost: ["Water"],
			effect: { ja: "相手の山札を上から1枚トラッシュする。" },
		},
		{
			name: { ja: "たいあたり" },
			damage: 30,
			cost: ["Water", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564328,
				tcgplayer: 603328,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564328 },
		},
	],
	rarity: "Common",
	dexId: [712],
}

export default card
