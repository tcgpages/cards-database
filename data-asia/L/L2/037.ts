import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "ブラッキー" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 90,
	types: ["Darkness"],

	description: { ja: "こうふんすると からだじゅうの けあなから どくその まじった あせを ふきとばし みをまもる。" },
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },

	attacks: [
		{
			name: { ja: "つきかげのキバ" },
			damage: 30,
			cost: ["Darkness"],
			effect: { ja: "次の相手の番、このポケモンは、ポケパワーまたはポケボディーを持つ相手のポケモンから、ワザのダメージや効果を受けない。" },
		},
		{
			name: { ja: "クイックアタック" },
			damage: "30+",
			cost: ["Darkness", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669039,
				tcgplayer: 608831,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 669039 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669039 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669039 },
		},
	],
	rarity: "Holo Rare",
	dexId: [197],
}

export default card
