import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ゴウカザル" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 120,
	types: ["Fighting"],
	stage: "Stage2",
	evolveFrom: { ja: "モウカザル" },
	level: 49,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "かえんのまい" },
			effect: {
				ja: "自分の番に、このカードを手札から出してポケモンを進化させたとき、1回使える。コインを1回投げオモテなら、自分の山札の炎エネルギーを4枚まで選び、自分のポケモンに好きなようにつける。その後、山札を切る。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "インファイト" },
			damage: 60,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "次の相手の番、自分が受けるワザのダメージは、「+30」される。" },
		},
		{
			name: { ja: "えんしょう" },
			damage: 80,
			cost: ["Fire", "Fire", "Colorless", "Colorless"],
			effect: { ja: "自分の炎エネルギーを2個トラッシュし、相手のベンチポケモン全員にも、それぞれ20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+30" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690619,
				tcgplayer: 608167,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 690619 },
		},
	],
	rarity: "Holo Rare",
	dexId: [392],
}

export default card
