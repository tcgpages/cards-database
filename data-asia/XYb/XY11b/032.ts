import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "キリキザン" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 100,
	types: ["Darkness", "Metal"],

	description: { ja: "大勢の コマタナを 従えて 獲物を 群れで 追いつめる。 とどめは キリキザンが 刺す。" },
	stage: "Stage1",
	evolveFrom: { ja: "コマタナ" },

	attacks: [
		{
			name: { ja: "かたきうち" },
			damage: "30+",
			cost: ["Colorless"],
			effect: { ja: "前の相手の番に、ワザのダメージで、自分のポケモンがきぜつしていたなら、60ダメージを追加。" },
		},
		{
			name: { ja: "マッハクロー" },
			damage: 60,
			cost: ["Darkness", "Colorless"],
			effect: { ja: "このワザのダメージは抵抗力の計算をしない。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562591,
				tcgplayer: 603270,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 562591 },
		},
	],
	rarity: "Rare",
	dexId: [625],
}

export default card
