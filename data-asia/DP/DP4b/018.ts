import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "グレイシア" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "ぜんしんの たいもうを こおらせて ハリのように するどく とがらせる。 てきから みを まもる しゅだん。" },
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },
	level: 44,

	attacks: [
		{
			name: { ja: "ゆきがくれ" },
			damage: 30,
			cost: ["Water"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、自分はワザのダメージや効果を受けない。" },
		},
		{
			name: { ja: "スピードスライド" },
			damage: 60,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "このワザは、相手の抵抗力・すべての効果に関係なく、ダメージを与える。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 698608 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 698608 },
		},
	],
	rarity: "Holo Rare",
	dexId: [471],
}

export default card
