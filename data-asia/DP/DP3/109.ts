import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "アブソル" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],

	description: { ja: "さいがいの よかんを かんじとる。 きけんを しらせる ときだけ ひとまえに あらわれるという。" },
	stage: "Basic",
	level: 31,

	attacks: [
		{
			name: { ja: "わざわいのかぜ" },
			cost: ["Colorless"],
			effect: { ja: "相手の手札から、オモテを見ないでカードを1枚選び、トラッシュ。トラッシュしたカードが「トレーナーのカード」なら、さらに1枚トラッシュ。" },
		},
		{
			name: { ja: "しゅうげき" },
			damage: 10,
			cost: ["Darkness"],
			effect: { ja: "このワザのダメージは、この「アブソル」を手札から場に出した番だけ、「40」になる。（対戦のスタートのときに出していた場合は、そのまま。）" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 698892 },
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698892,
				tcgplayer: 605884,
			},
		},
	],
	rarity: "Rare",
	dexId: [359],
}

export default card
