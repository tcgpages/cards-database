import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "エテボース" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "2ほんの しっぽで きのみの からを きように むいて たべる。ほんものの うでは ほとんど つかわなくなった。" },
	stage: "Stage1",
	evolveFrom: { ja: "エイパム" },
	level: 36,

	attacks: [
		{
			name: { ja: "しっぽであやつる" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手プレイヤーは、オモテが出るまでコインを投げ続ける。ウラが出るたび、自分は相手のエネルギーを1枚はがし、相手の山札の一番下にもどす。" },
		},
		{
			name: { ja: "チャリティーテール" },
			damage: 80,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "のぞむなら、ダメージを与える前に、相手プレイヤーは手札を2枚トラッシュしてよい。その場合、このワザのダメージは「10」になる。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699085,
				tcgplayer: 605815,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 699085,
				tcgplayer: 605815,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [424],
}

export default card
