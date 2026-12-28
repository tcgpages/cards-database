import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ゴルダック" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "みずうみに すむ ポケモン。 およぐ スピードは オリンピックの きんメダリストよりも はやい。" },
	stage: "Stage1",
	evolveFrom: { ja: "コダック" },
	level: 39,

	attacks: [
		{
			name: { ja: "アンコール" },
			damage: 20,
			cost: ["Psychic"],
			effect: { ja: "相手のワザを1つ選ぶ。次の相手の番、その相手は、そのワザしか使えない。" },
		},
		{
			name: { ja: "ブレイクビーム" },
			damage: "40+",
			cost: ["Water", "Psychic"],
			effect: { ja: "のぞむなら、20ダメージを追加してよい。その場合、自分をこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698799,
				tcgplayer: 605919,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698799,
				tcgplayer: 605919,
			},
		},
	],
	rarity: "Rare",
	dexId: [55],
}

export default card
