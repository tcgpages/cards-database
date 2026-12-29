import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "ダーテング" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 140,
	types: ["Grass", "Darkness"],

	description: { ja: "葉っぱの ウチワを あおぐと 風速３０メートルの 突風が 巻き起こり 民家を 吹き飛ばす。" },
	stage: "Stage2",
	evolveFrom: { ja: "コノハナ" },

	attacks: [
		{
			name: { ja: "よこしまなかぜ" },
			damage: 40,
			cost: ["Grass"],
			effect: { ja: "次の相手の番の終わりまで、おたがいの場の「ポケモンのどうぐ」「スタジアム」の効果は、すべてなくなる。（新しく場に出したカードもふくむ。）" },
		},
		{
			name: { ja: "じんつうりき" },
			damage: "60+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分の手札と相手の手札が同じ枚数なら、60ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562621,
				tcgplayer: 603249,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 562621 },
		},
	],
	rarity: "Rare",
	dexId: [275],
}

export default card
