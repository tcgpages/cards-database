import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ナッシー" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "あるく ねったいうりんと よばれる。 おおきくなった あたまの ひとつが じめんに おちると タマタマになる。" },
	stage: "Stage1",
	evolveFrom: { ja: "タマタマ" },
	level: 46,

	attacks: [
		{
			name: { ja: "ゆうばくだま" },
			damage: "30×",
			cost: ["Colorless"],
			effect: { ja: "自分と相手の基本エネルギーの合計数ぶんコインを投げ、オモテ×30ダメージ。" },
		},
		{
			name: { ja: "えいようほきゅう" },
			cost: ["Grass"],
			effect: { ja: "自分の山札の草エネルギーを2枚まで選び、自分のポケモンに好きなようにつける。その後、山札を切る。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698998,
				tcgplayer: 605825,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698998,
				tcgplayer: 605825,
			},
		},
	],
	rarity: "Rare",
	dexId: [103],
}

export default card
