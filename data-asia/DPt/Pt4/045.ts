import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "マルノーム" },
	illustrator: "Aya Kusube",
	category: "Pokemon",
	hp: 100,
	types: ["Psychic"],
	stage: "Stage1",
	evolveFrom: { ja: "ゴクリン" },
	level: 40,

	attacks: [
		{
			name: { ja: "ダメージローラー" },
			cost: ["Psychic"],
			effect: { ja: "相手の残りHPが自分の残りHPと同じになるように、相手にダメージカウンターをのせる。（相手の残りHPが、自分の残りHP以下なら、このワザは失敗。）" },
		},
		{
			name: { ja: "まきこみタックル" },
			damage: "50+",
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "のぞむなら、30ダメージを追加してよい。その場合、自分のポケモン1匹にも、弱点・抵抗力に関係なく、30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676178,
				tcgplayer: 607723,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 676178,
				tcgplayer: 607723,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [317],
}

export default card
