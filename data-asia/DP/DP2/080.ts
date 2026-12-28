import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "サナギラス" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "がんばんのような かたい からだ。 あっしゅくした ガスを ふんしゃして まるで ロケットのように とびだす。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヨーギラス" },
	level: 31,

	attacks: [
		{
			name: { ja: "あっしゅくガス" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のポケモン全員に、それぞれ10ダメージ。" },
		},
		{
			name: { ja: "ロケットタックル" },
			damage: 50,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "自分にも10ダメージ。コインを1回投げオモテなら、次の相手の番、自分はワザによるダメージを受けない。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "+20" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699074,
				tcgplayer: 605867,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699074,
				tcgplayer: 605867,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [247],
}

export default card
