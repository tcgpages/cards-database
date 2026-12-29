import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "モジャンボ" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 110,
	types: ["Grass"],

	description: { ja: "しょくぶつの ツルで できた うでを のばして えものを からめとる。 うでを たべられても へっちゃら。" },
	stage: "Stage1",
	evolveFrom: { ja: "モンジャラ" },
	level: 38,

	attacks: [
		{
			name: { ja: "パワーウィップ" },
			cost: ["Grass"],
			effect: { ja: "相手のポケモン1匹に、自分の基本エネルギー×10ダメージ。" },
		},
		{
			name: { ja: "からめてすいとる" },
			damage: 60,
			cost: ["Grass", "Grass", "Colorless", "Colorless"],
			effect: { ja: "自分のダメージカウンターを3個とる。次の相手の番、このワザを受けた相手はにげるができない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+30" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698665,
				tcgplayer: 606800,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698665,
				tcgplayer: 606800,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [465],
}

export default card
