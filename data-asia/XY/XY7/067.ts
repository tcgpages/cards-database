import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "ポリゴンZ" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 130,
	types: ["Colorless"],

	description: { ja: "異次元空間を 自由に 移動できるように プログラムを 修正したが ミスした らしい。" },
	stage: "Stage2",
	evolveFrom: { ja: "ポリゴン2" },

	abilities: [
		{
			type: "Ancient Trait",
			name: { ja: "Θ（シータ）ストップ" },
			effect: { ja: "このポケモンは、相手のポケモンからの特性の効果を受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "デジリブート" },
			cost: ["Colorless"],
			effect: {
				ja: "自分のベンチの進化しているポケモンを好きなだけ選ぶ。その後、選んだポケモン全員の上から、それぞれ「進化カード」を好きなだけはがして退化させる。はがしたカードは、手札にもどす。",
			},
		},
		{
			name: { ja: "せんこうだん" },
			damage: 50,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563579,
				tcgplayer: 603959,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563579,
				tcgplayer: 603959,
			},
		},
	],
	rarity: "Rare",
	dexId: [474],
}

export default card
