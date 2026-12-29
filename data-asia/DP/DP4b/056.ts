import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "チルット" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 40,
	types: ["Colorless"],

	description: { ja: "わたのような つばさを もつ。 ひとの あたまに ちょこんと のると わたの ぼうしみたいに みえる。" },
	stage: "Basic",
	level: 7,

	attacks: [
		{
			name: { ja: "ばいそくいどう" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、自分はワザのダメージや効果を受けない。" },
		},
		{
			name: { ja: "つきぬける" },
			damage: 10,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモン1匹にも、10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698646,
				tcgplayer: 606868,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698646,
				tcgplayer: 606868,
			},
		},
	],
	rarity: "Common",
	dexId: [333],
}

export default card
