import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ウソッキー" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],

	description: { ja: "じゅもくの ように みえる からだは じつは いわや いしに ちかい。 みずには めっぽう よわいのだ。" },
	stage: "Basic",
	level: 22,

	attacks: [
		{
			name: { ja: "はぐらかす" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "自分の進化前に「ウソハチ」のカードがあるなら、コインを1回投げる。オモテなら、次の相手の番、自分はワザによるダメージや効果を受けない。" },
		},
		{
			name: { ja: "まるめこむ" },
			damage: 30,
			cost: ["Fighting", "Fighting"],
			effect: { ja: "相手を相手のベンチポケモンと入れ替える。入れ替えるベンチポケモンは相手プレイヤーが選ぶ。新しくバトル場に出たポケモンは、次の相手の番、にげるができない。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699072,
				tcgplayer: 605829,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699072,
				tcgplayer: 605829,
			},
		},
	],
	rarity: "Rare",
	dexId: [185],
}

export default card
