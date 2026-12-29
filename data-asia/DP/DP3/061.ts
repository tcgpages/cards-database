import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ミュウ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "あらゆる わざを つかうため ポケモンの せんぞと かんがえる がくしゃが たくさん いる。" },
	stage: "Basic",
	level: 40,

	attacks: [
		{
			name: { ja: "サイコバランス" },
			cost: [],
			effect: { ja: "自分の手札の枚数が、相手の手札の枚数と同じになるように、自分の山札からカードを引く。（自分の手札の枚数が、相手の手札の枚数以上なら、このワザは失敗。）" },
		},
		{
			name: { ja: "なりかわり" },
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: {
				ja: "相手のトラッシュの「ポケモン」のワザを1つ選び、そのワザのダメージや効果を、このワザのものとして使う。（自分のエネルギーに関係する効果にしたがえないなら、このワザは失敗。）",
			},
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 698830 },
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698830,
				tcgplayer: 605938,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [151],
}

export default card
