import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ピジョット" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 120,
	types: ["Colorless"],

	description: { ja: "ピジョットが ちからいっぱい はばたくと たいぼくも しなるほどの きょうふうを まきおこす。" },
	stage: "Stage2",
	evolveFrom: { ja: "ピジョン" },
	level: 50,

	attacks: [
		{
			name: { ja: "オウムがえし" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "前の相手の番に、自分がワザによるダメージを受けていたなら、そのダメージと同じダメージを、相手に与える。" },
		},
		{
			name: { ja: "ふきとばし" },
			damage: 50,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手を相手のベンチポケモンと入れ替える。入れ替えるベンチポケモンは相手プレイヤーが選ぶ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+30" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698871,
				tcgplayer: 605950,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698871,
				tcgplayer: 605950,
			},
		},
	],
	rarity: "Rare",
	dexId: [18],
}

export default card
